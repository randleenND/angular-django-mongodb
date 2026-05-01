import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-aid-portal',
  standalone: false,
  templateUrl: './aid-portal.component.html',
  styleUrls: ['./aid-portal.component.css']
})
export class AidPortalComponent implements OnInit {
  aidForm!: FormGroup;
  centers: any[] = [];
  successMessage: string = '';
  isSubmitting: boolean = false;

  constructor(private fb: FormBuilder, private api: ApiService) { }

  ngOnInit(): void {
    this.initForm();
    this.loadCenters();
  }

  private initForm(): void {
    this.aidForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      center: ['', Validators.required]
    });
  }

  loadCenters(): void {
    this.api.getCenters().subscribe({
      next: (data) => { this.centers = data; },
      error: (err) => console.error("UnityRelief Error:", err)
    });
  }

  submitRequest(): void {
    if (this.aidForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;

      this.api.createAidRequest(this.aidForm.value).subscribe({
        next: (res) => {
          this.successMessage = "Request submitted successfully!";
          this.isSubmitting = false;
          this.aidForm.reset({ center: '' });
          setTimeout(() => this.successMessage = '', 5000);
        },
        error: (err: any) => {
          this.isSubmitting = false;
          const msg = err.status === 500 ? "ID Serialization Error (Check Django Serializer)" : "Submission failed.";
          alert(msg);
        }
      });
    }
  }
}