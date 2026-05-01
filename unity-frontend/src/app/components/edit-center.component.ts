import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-edit-center',
    standalone: false,
    template: `
    <div class="list-container">

      <!-- Header -->
      <div class="header-nav">
        <a class="back-link" (click)="goBack()">
          <span class="material-icons">arrow_back_ios_new</span>
        </a>
        <h1 class="page-title">Edit Relief Center</h1>
        <div style="width: 40px;"></div>
      </div>

      <hr class="title-divider">

      <!-- Loading -->
      <div *ngIf="!center" class="empty-state">
        <span class="material-icons empty-icon">hourglass_top</span>
        <p>Loading center data...</p>
      </div>

      <!-- Success -->
      <div *ngIf="successMessage" class="alert-success">
        <span class="material-icons">check_circle</span>
        {{ successMessage }}
      </div>

      <!-- Form Card -->
      <div class="form-card" *ngIf="center">

        <div class="form-card-header">
          <span class="card-emoji">🏛️</span>
          <div>
            <h2 class="card-title">Update Center Details</h2>
            <p class="card-subtitle">Edit the information for this relief center.</p>
          </div>
        </div>

        <div class="portal-form">

          <!-- Center Name -->
          <div class="form-group full-width">
            <label>Center Name</label>
            <div class="input-wrapper">
              <span class="material-icons input-icon">apartment</span>
              <input type="text" [(ngModel)]="center.center_name" placeholder="e.g. Beirut Central Hub">
            </div>
          </div>

          <!-- Location -->
          <div class="form-group">
            <label>Location</label>
            <div class="input-wrapper">
              <span class="material-icons input-icon">location_on</span>
              <input type="text" [(ngModel)]="center.location" placeholder="City or District">
            </div>
          </div>

          <!-- Category -->
          <div class="form-group">
            <label>Category</label>
            <div class="input-wrapper">
              <span class="material-icons input-icon">category</span>
              <select [(ngModel)]="center.category">
                <option value="Shelter">Shelter</option>
                <option value="Food & Water">Food & Water</option>
                <option value="Medical">Medical</option>
                <option value="Clothing & Bedding">Clothing & Bedding</option>
                <option value="Hygiene & Sanitation">Hygiene & Sanitation</option>
                <option value="Baby & Child Care">Baby & Child Care</option>
                <option value="Logistics & Transport">Logistics & Transport</option>
                <option value="Mental Health Support">Mental Health Support</option>
                <option value="Power & Energy">Power & Energy (Solar/Fuel)</option>
                <option value="General Aid">General Aid</option>
              </select>
            </div>
          </div>

          <!-- Capacity -->
          <div class="form-group">
            <label>Capacity (Max People)</label>
            <div class="input-wrapper">
              <span class="material-icons input-icon">groups</span>
              <input type="number" [(ngModel)]="center.capacity" placeholder="e.g. 200">
            </div>
          </div>

          <!-- Contact -->
          <div class="form-group">
            <label>Contact Number</label>
            <div class="input-wrapper">
              <span class="material-icons input-icon">phone</span>
              <input type="text" [(ngModel)]="center.contact_number" placeholder="e.g. 70123456">
            </div>
          </div>

          <!-- Divider -->
          <div class="full-width section-divider">
            <span>Uploads</span>
          </div>

          <!-- Center Photo -->
          <div class="form-group">
            <label>Center Photo</label>
            <div class="upload-box" (click)="photoInput.click()">
              <div *ngIf="!imagePreview" class="upload-placeholder">
                <span class="material-icons">add_photo_alternate</span>
                <span>Click to upload JPG / PNG</span>
              </div>
              <img *ngIf="imagePreview" [src]="formatImageUrl(imagePreview)" class="upload-preview">
            </div>
            <button *ngIf="imagePreview" (click)="removeImage()" class="remove-btn">
              <span class="material-icons">delete</span> Remove Photo
            </button>
            <input #photoInput type="file" (change)="onImageSelected($event)"
              accept="image/*" style="display:none">
          </div>

          <!-- Operating Manual -->
          <div class="form-group">
            <label>Operating Manual</label>
            <div class="upload-box pdf-box" (click)="pdfInput.click()">
              <div *ngIf="!pdfName" class="upload-placeholder">
                <span class="material-icons">upload_file</span>
                <span>{{ center.operating_manual ? 'Replace PDF' : 'Click to upload PDF' }}</span>
              </div>
              <div *ngIf="pdfName" class="pdf-selected">
                <span class="material-icons">picture_as_pdf</span>
                <span class="pdf-name">{{ pdfName }}</span>
              </div>
            </div>
            <div class="pdf-actions" *ngIf="center.operating_manual || pdfName">
              <a *ngIf="center.operating_manual && !pdfDeleted"
                [href]="formatImageUrl(center.operating_manual)"
                target="_blank" class="view-link">
                <span class="material-icons">visibility</span> View Current
              </a>
              <button *ngIf="pdfName" (click)="removePdf()" class="remove-btn">
                <span class="material-icons">delete</span> Remove
              </button>
            </div>
            <input #pdfInput type="file" (change)="onPdfSelected($event)"
              accept="application/pdf" style="display:none">
          </div>

          <!-- Action Buttons -->
          <div class="full-width form-actions">
            <button class="cancel-btn" (click)="goBack()">
              <span class="material-icons">close</span>
              Cancel
            </button>
            <button class="submit-btn" (click)="updateCenter()">
              <span class="material-icons">save</span>
              Save Changes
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
      margin: 28px auto 80px;
      padding: 0 24px;
      font-family: 'DM Sans', sans-serif;
    }

    /* ── Header ── */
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
      cursor: pointer;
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

    /* ── Alerts ── */
    .alert-success {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #e8f5e9;
      color: #2e7d32;
      border: 1.5px solid #a5d6a7;
      border-radius: 12px;
      padding: 14px 18px;
      margin-bottom: 24px;
      font-weight: 600;
      font-size: 0.95rem;
    }

    .alert-success .material-icons { font-size: 22px; }

    /* ── Form Card ── */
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

    /* ── Form Grid ── */
    .portal-form {
      display: grid;
      grid-template-columns: 1fr 1fr;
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

    /* ── Inputs ── */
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
      -webkit-appearance: none;
    }

    input:focus, select:focus {
      border-color: #4caf50;
      background: #fff;
    }

    /* ── Section Divider ── */
    .section-divider {
      display: flex;
      align-items: center;
      gap: 12px;
      margin: 8px 0;
    }

    .section-divider span {
      font-size: 0.78rem;
      font-weight: 700;
      color: #90a4ae;
      text-transform: uppercase;
      letter-spacing: 1px;
      white-space: nowrap;
    }

    .section-divider::before,
    .section-divider::after {
      content: '';
      flex: 1;
      height: 1.5px;
      background: rgba(255,255,255,0.7);
    }

    /* ── Upload Boxes ── */
    .upload-box {
      border: 2px dashed #b0c4de;
      border-radius: 12px;
      background: rgba(255,255,255,0.5);
      cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
      overflow: hidden;
      min-height: 110px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .upload-box:hover {
      border-color: #4caf50;
      background: rgba(255,255,255,0.8);
    }

    .upload-placeholder {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      color: #90a4ae;
      font-size: 0.85rem;
      font-weight: 500;
      padding: 20px;
      text-align: center;
    }

    .upload-placeholder .material-icons {
      font-size: 32px;
      color: #b0bec5;
    }

    .upload-preview {
      width: 100%;
      height: 110px;
      object-fit: cover;
    }

    .pdf-box { min-height: 80px; }

    .pdf-selected {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 16px 20px;
      color: #1565c0;
      font-weight: 600;
      font-size: 0.88rem;
    }

    .pdf-selected .material-icons {
      font-size: 28px;
      color: #e53935;
    }

    .pdf-name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 180px;
    }

    .pdf-actions {
      display: flex;
      gap: 10px;
      align-items: center;
      margin-top: 4px;
    }

    .view-link {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 0.8rem;
      color: #1565c0;
      text-decoration: none;
      font-weight: 600;
    }

    .view-link:hover { text-decoration: underline; }
    .view-link .material-icons { font-size: 16px; }

    .remove-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: none;
      border: none;
      color: #c62828;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      padding: 0;
    }

    .remove-btn .material-icons { font-size: 16px; }

    /* ── Action Buttons ── */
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

    .submit-btn:hover {
      background: #2e7d32;
      transform: translateY(-1px);
      box-shadow: 0 8px 20px rgba(46, 125, 50, 0.25);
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

    /* ── Empty / Loading ── */
    .empty-state { text-align: center; color: #90a4ae; margin-top: 60px; }
    .empty-icon { font-size: 48px; margin-bottom: 10px; display: block; }

    /* ── Material Icons ── */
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

    @media (max-width: 600px) {
      .portal-form { grid-template-columns: 1fr; }
      .full-width { grid-column: span 1; }
      .form-card { padding: 20px; }
    }
  `]
})
export class EditCenterComponent implements OnInit {
    center: any = null;
    centerId: string = '';
    successMessage: string = '';

    imagePreview: any = null;
    selectedImage: File | null = null;
    imageDeleted: boolean = false;

    selectedPdf: File | null = null;
    pdfName: string = '';
    pdfDeleted: boolean = false;

    private baseUrl = 'http://127.0.0.1:8000';

    constructor(
        private route: ActivatedRoute,
        private api: ApiService,
        private router: Router,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {
        this.centerId = this.route.snapshot.paramMap.get('id') || '';
        if (this.centerId) {
            this.api.getCenterById(this.centerId).subscribe({
                next: (data: any) => {
                    this.center = Array.isArray(data) ? data[0] : data;
                    if (this.center) {
                        this.imagePreview = this.center.center_image || this.center.profile_image;
                        if (this.center.operating_manual) {
                            const parts = this.center.operating_manual.split('/');
                            this.pdfName = parts[parts.length - 1];
                        }
                    }
                    this.cdr.detectChanges();
                },
                error: (err: any) => {
                    console.error("Fetch failed:", err);
                }
            });
        }
    }

    formatImageUrl(url: string): string {
        if (!url) return '';
        if (url.startsWith('data:') || url.startsWith('http')) return url;
        return `${this.baseUrl}${url}`;
    }

    onImageSelected(event: any): void {
        const file = event.target.files[0];
        if (file) {
            this.selectedImage = file;
            this.imageDeleted = false;
            const reader = new FileReader();
            reader.onload = () => {
                this.imagePreview = reader.result;
                this.cdr.detectChanges();
            };
            reader.readAsDataURL(file);
        }
    }

    onPdfSelected(event: any): void {
        const file = event.target.files[0];
        if (file) {
            this.selectedPdf = file;
            this.pdfName = file.name;
            this.pdfDeleted = false;
        }
    }

    removeImage(): void {
        this.selectedImage = null;
        this.imagePreview = null;
        this.imageDeleted = true;
    }

    removePdf(): void {
        this.selectedPdf = null;
        this.pdfName = '';
        this.pdfDeleted = true;
    }

    updateCenter(): void {
        const formData = new FormData();
        formData.append('center_name', this.center.center_name);
        formData.append('location', this.center.location);
        formData.append('capacity', this.center.capacity.toString());
        formData.append('category', this.center.category);

        if (this.selectedImage) {
            formData.append('center_image', this.selectedImage);
        } else if (this.imageDeleted) {
            formData.append('center_image', '');
        }

        if (this.selectedPdf) {
            formData.append('operating_manual', this.selectedPdf);
        } else if (this.pdfDeleted) {
            formData.append('operating_manual', '');
        }

        this.api.updateCenter(this.centerId, formData).subscribe({
            next: () => {
                this.successMessage = 'Center updated successfully!';
                this.cdr.detectChanges();
                setTimeout(() => this.router.navigate(['/centers']), 1500);
            },
            error: (err) => console.error("Update failed:", err)
        });
    }

    goBack(): void {
        this.router.navigate(['/centers']);
    }
}