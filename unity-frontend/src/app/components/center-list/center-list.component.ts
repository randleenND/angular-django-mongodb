import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-center-list',
  standalone: false,
  templateUrl: './center-list.component.html',
  styleUrls: ['./center-list.component.css']
})
export class CenterListComponent implements OnInit {
  public baseUrl: string = 'http://127.0.0.1:8000';

  centers: any[] = [];
  filteredCenters: any[] = [];
  categories: string[] = [
    'Shelter',
    'Food & Water',
    'Medical',
    'Clothing & Bedding',
    'Hygiene & Sanitation',
    'Baby & Child Care',
    'Logistics & Transport',
    'Mental Health Support',
    'Power & Energy',
    'General Aid'
  ];
  searchQuery: string = '';
  selectedCategory: string = '';

  constructor(private api: ApiService, public router: Router) { }

  ngOnInit(): void {
    this.loadCenters();
  }

  applyFilters(): void {
    const searchLower = this.searchQuery.toLowerCase().trim();

    this.filteredCenters = this.centers.filter(center => {
      const matchesSearch = !searchLower ||
        center.center_name.toLowerCase().includes(searchLower) ||
        center.location.toLowerCase().includes(searchLower);

      const matchesCategory = !this.selectedCategory ||
        center.category === this.selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }

  loadCenters(): void {
    this.api.getCenters('', 'center_name').subscribe({
      next: (data: any[]) => {
        this.centers = data;
        this.applyFilters();
      },
      error: (err: any) => console.error("Sync Error:", err)
    });
  }

  formatImageUrl(path: string): string {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${this.baseUrl}${cleanPath}`;
  }

  removeCenter(id: string): void {
    if (confirm('Are you sure you want to remove this relief center?')) {
      this.api.deleteCenter(id).subscribe({
        next: () => {
          this.centers = this.centers.filter(c => c.id !== id);
          this.applyFilters();
        },
        error: (err: any) => console.error("Delete failed:", err)
      });
    }
  }

  /**
   * FIX FOR TS2339:
   * This method must exist for the (click) in your HTML to work.
   */
  viewDetails(id: string): void {
    this.router.navigate(['/center-detail', id]);
  }
}