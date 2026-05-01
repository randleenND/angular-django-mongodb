import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-edit-request',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="list-container">

      <!-- Header -->
      <div class="header-nav">
        <a routerLink="/my-requests" class="back-link">
          <span class="material-icons">arrow_back_ios_new</span>
        </a>
        <h1 class="page-title">Edit Request</h1>
        <div style="width: 40px;"></div>
      </div>

      <hr class="title-divider">

      <!-- Loading -->
      <div *ngIf="isLoading" class="empty-state">
        <span class="material-icons empty-icon">hourglass_top</span>
        <p>Loading request...</p>
      </div>

      <!-- Success -->
      <div *ngIf="successMessage" class="alert-success">
        <span class="material-icons">check_circle</span>
        {{ successMessage }}
      </div>

      <!-- Error -->
      <div *ngIf="errorMessage" class="alert-error">
        <span class="material-icons">error_outline</span>
        {{ errorMessage }}
      </div>

      <!-- Form Card -->
      <div class="form-card" *ngIf="!isLoading && editForm">

        <div class="form-card-header">
          <span class="card-emoji">✏️</span>
          <div>
            <h2 class="card-title">Update Request</h2>
            <p class="card-subtitle">
              Request <span class="req-id">#{{ requestId?.substring(0, 8) }}</span>
            </p>
          </div>
        </div>

        <form [formGroup]="editForm" (ngSubmit)="saveChanges()" class="portal-form">

          <!-- Name -->
          <div class="form-group full-width">
            <label>Full Name</label>
            <div class="input-wrapper">
              <span class="material-icons input-icon">person</span>
              <input type="text" formControlName="name" placeholder="e.g. Louay Hamdan">
            </div>
            <div class="error-msg" *ngIf="editForm.get('name')?.invalid && editForm.get('name')?.touched">
              Name is required (min 3 characters).
            </div>
          </div>

          <!-- Relief Center -->
          <div class="form-group full-width">
            <label>Relief Center</label>
            <div class="input-wrapper">
              <span class="material-icons input-icon">location_on</span>
              <select formControlName="center">
                <option value="" disabled>Choose a center...</option>
                <option *ngFor="let c of centers" [value]="c.id">{{ c.center_name }}</option>
              </select>
            </div>
            <div class="error-msg" *ngIf="editForm.get('center')?.invalid && editForm.get('center')?.touched">
              Please select a center.
            </div>
          </div>

          <!-- Description -->
          <div class="form-group full-width">
            <label>Detailed Needs</label>
            <textarea formControlName="description" rows="5"
              placeholder="Describe how we can help you..."></textarea>
            <div class="error-msg" *ngIf="editForm.get('description')?.invalid && editForm.get('description')?.touched">
              Please provide at least 10 characters.
            </div>
          </div>

          <!-- Actions -->
          <div class="full-width form-actions">
            <button type="button" class="cancel-btn" routerLink="/my-requests">
              <span class="material-icons">close</span>
              Cancel
            </button>
            <button type="submit" [disabled]="editForm.invalid || isSaving" class="submit-btn">
              <span class="material-icons">save</span>
              {{ isSaving ? 'Saving...' : 'Save Changes' }}
            </button>
          </div>

        </form>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
    @import url('https://fonts.googleapis.com/icon?family=Material+Icons');

    * { box-sizing: border-box; }

    .list-container {
      max-width: 860px;
      margin: 28px auto 80px;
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
      margin: 10px 0 28px;
    }

    .alert-success, .alert-error {
      display: flex;
      align-items: center;
      gap: 10px;
      border-radius: 12px;
      padding: 14px 18px;
      margin-bottom: 24px;
      font-weight: 600;
      font-size: 0.95rem;
    }

    .alert-success {
      background: #e8f5e9;
      color: #2e7d32;
      border: 1.5px solid #a5d6a7;
    }

    .alert-error {
      background: #fce4ec;
      color: #c62828;
      border: 1.5px solid #ef9a9a;
    }

    .alert-success .material-icons,
    .alert-error .material-icons { font-size: 22px; }

    .form-card {
      background: #e8f4fd;
      border-radius: 18px;
      padding: 32px;
      box-shadow: 0 4px 20px rgba(30, 90, 160, 0.08);
    }

    .form-card-header {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 32px;
      padding-bottom: 24px;
      border-bottom: 1.5px solid rgba(255,255,255,0.6);
    }

    .card-emoji { font-size: 36px; line-height: 1; }

    .card-title {
      margin: 0 0 4px;
      font-size: 1.25rem;
      font-weight: 700;
      color: #1a237e;
    }

    .card-subtitle {
      margin: 0;
      font-size: 0.88rem;
      color: #607d8b;
    }

    .req-id {
      font-family: 'Courier New', monospace;
      color: #90a4ae;
      font-weight: 600;
    }

    .portal-form {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .full-width { grid-column: 1 / -1; }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    .form-group label {
      font-size: 0.82rem;
      font-weight: 600;
      color: #455a64;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }

    .input-icon {
      position: absolute;
      left: 12px;
      color: #90a4ae;
      font-size: 20px;
      pointer-events: none;
      z-index: 1;
    }

    input, select {
      width: 100%;
      padding: 11px 14px 11px 42px;
      border: 1.5px solid #dde3ea;
      border-radius: 10px;
      font-size: 0.95rem;
      font-family: 'DM Sans', sans-serif;
      background: #f8fafc;
      color: #1a2b3c;
      outline: none;
      transition: border-color 0.2s, background 0.2s;
      appearance: none;
    }

    input:focus, select:focus {
      border-color: #4caf50;
      background: #fff;
    }

    textarea {
      width: 100%;
      padding: 12px 14px;
      border: 1.5px solid #dde3ea;
      border-radius: 10px;
      font-size: 0.95rem;
      font-family: 'DM Sans', sans-serif;
      background: #f8fafc;
      color: #1a2b3c;
      outline: none;
      resize: vertical;
      transition: border-color 0.2s, background 0.2s;
    }

    textarea:focus {
      border-color: #4caf50;
      background: #fff;
    }

    .error-msg {
      font-size: 0.78rem;
      color: #c62828;
      font-weight: 500;
    }

    .form-actions {
      display: flex;
      gap: 12px;
      justify-content: flex-end;
      margin-top: 8px;
    }

    .submit-btn, .cancel-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      border-radius: 12px;
      font-size: 0.95rem;
      font-weight: 700;
      font-family: 'DM Sans', sans-serif;
      cursor: pointer;
      border: none;
      transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
    }

    .submit-btn {
      background: #1a2b3c;
      color: white;
      box-shadow: 0 4px 14px rgba(26, 43, 60, 0.2);
    }

    .submit-btn:hover:not(:disabled) {
      background: #2e7d32;
      transform: translateY(-1px);
      box-shadow: 0 8px 20px rgba(46, 125, 50, 0.25);
    }

    .submit-btn:disabled {
      background: #b0bec5;
      color: #eceff1;
      cursor: not-allowed;
      box-shadow: none;
    }

    .cancel-btn {
      background: #f1f5f9;
      color: #455a64;
    }

    .cancel-btn:hover {
      background: #e2e8f0;
      transform: translateY(-1px);
    }

    .submit-btn .material-icons,
    .cancel-btn .material-icons { font-size: 18px; }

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
export class EditRequestComponent implements OnInit {
  editForm!: FormGroup;
  centers: any[] = [];
  isLoading = true;
  isSaving = false;
  successMessage = '';
  errorMessage = '';
  requestId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiService,
    private cdr: ChangeDetectorRef  // ✅ added
  ) { }

  ngOnInit(): void {
    this.requestId = this.route.snapshot.paramMap.get('id');
    this.loadCenters();
  }

  loadCenters(): void {
    this.api.getCenters().subscribe({
      next: (data: any[]) => {
        this.centers = data;
        this.loadRequest();
      },
      error: (err) => {
        console.error('Centers error:', err);
        this.loadRequest();
      }
    });
  }

  loadRequest(): void {
    if (!this.requestId) {
      this.errorMessage = 'Invalid request ID.';
      this.isLoading = false;
      this.cdr.detectChanges();  // ✅ added
      return;
    }
    this.api.getAidRequestById(this.requestId).subscribe({
      next: (data: any) => {
        const req = Array.isArray(data) ? data[0] : data;
        const centerId = typeof req.center === 'object' ? req.center?.id : req.center;
        this.editForm = this.fb.group({
          name: [req.name, [Validators.required, Validators.minLength(3)]],
          center: [centerId, Validators.required],
          description: [req.description, [Validators.required, Validators.minLength(10)]]
        });
        this.isLoading = false;
        this.cdr.detectChanges();  // ✅ forces template to re-evaluate *ngIf
        setTimeout(() => {
          this.editForm.patchValue({ center: centerId });
          this.cdr.detectChanges();  // ✅ forces dropdown to update
        }, 0);
      },
      error: (err) => {
        console.error('LOAD REQUEST ERROR:', err);
        this.errorMessage = 'Could not load the request. Please go back and try again.';
        this.isLoading = false;
        this.cdr.detectChanges();  // ✅ added
      }
    });
  }

  saveChanges(): void {
    if (this.editForm.invalid || !this.requestId) return;
    this.isSaving = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.api.updateAidRequest(this.requestId, this.editForm.value).subscribe({
      next: () => {
        this.isSaving = false;
        this.successMessage = 'Request updated successfully!';
        this.cdr.detectChanges();  // ✅ added
        setTimeout(() => this.router.navigate(['/my-requests']), 1500);
      },
      error: () => {
        this.isSaving = false;
        this.errorMessage = 'Failed to save changes. Please try again.';
        this.cdr.detectChanges();  // ✅ added
      }
    });
  }
}