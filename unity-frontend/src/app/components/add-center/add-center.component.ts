import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-add-center',
    standalone: false,
    templateUrl: './add-center.component.html',
    styleUrls: ['./add-center.component.css']
})
export class AddCenterComponent implements OnInit {
    centerForm!: FormGroup;
    selectedFile: File | null = null;
    selectedImage: File | null = null;

    // ✅ Add these three
    successMessage: string = '';
    imagePreview: string | null = null;
    pdfName: string = '';

    constructor(
        private fb: FormBuilder,
        private api: ApiService,
        public router: Router
    ) { }

    ngOnInit(): void {
        this.centerForm = this.fb.group({
            center_name: ['', [Validators.required, Validators.minLength(3)]],
            location: ['', Validators.required],
            category: ['Shelter', Validators.required],
            capacity: [10, [Validators.required, Validators.min(1)]],
            contact_number: ['', [Validators.required, Validators.maxLength(20)]]
        });
    }

    onFileSelected(event: any): void {
        const file = event.target.files[0];
        if (file) {
            this.selectedFile = file;
            this.pdfName = file.name; // ✅ shows filename in upload box
        }
    }

    onImageSelected(event: any): void {
        const file = event.target.files[0];
        if (file) {
            this.selectedImage = file;
            // ✅ generates preview for upload box
            const reader = new FileReader();
            reader.onload = () => {
                this.imagePreview = reader.result as string;
            };
            reader.readAsDataURL(file);
        }
    }

    submitForm(): void {
        if (this.centerForm.valid) {
            const formData = new FormData();
            formData.append('center_name', this.centerForm.value.center_name);
            formData.append('location', this.centerForm.value.location);
            formData.append('category', this.centerForm.value.category);
            formData.append('capacity', this.centerForm.value.capacity.toString());
            formData.append('contact_number', this.centerForm.value.contact_number);

            if (this.selectedFile) {
                formData.append('operating_manual', this.selectedFile, this.selectedFile.name);
            }
            if (this.selectedImage) {
                formData.append('center_image', this.selectedImage, this.selectedImage.name);
            }

            this.api.createCenter(formData).subscribe({
                next: () => {
                    this.successMessage = 'Relief Center added successfully!'; // ✅ replaces alert
                    setTimeout(() => this.router.navigate(['/centers']), 1500);
                },
                error: (err: any) => {
                    console.error("Submission failed:", err.error);
                    alert('Submission Error: Check console for details.');
                }
            });
        }
    }
}