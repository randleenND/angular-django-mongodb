import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AddCenterComponent } from './add-center.component'; // FIX 1: Corrected filename and class name
import { ApiService } from '../../services/api.service';

describe('AddCenterComponent', () => {
  let component: AddCenterComponent;
  let fixture: ComponentFixture<AddCenterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // FIX 2: Added necessary modules to prevent "No provider for..." errors
      imports: [
        ReactiveFormsModule,
        HttpClientTestingModule,
        RouterTestingModule
      ],
      declarations: [AddCenterComponent],
      providers: [ApiService]
    }).compileComponents();

    fixture = TestBed.createComponent(AddCenterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Trigger initial data binding
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});