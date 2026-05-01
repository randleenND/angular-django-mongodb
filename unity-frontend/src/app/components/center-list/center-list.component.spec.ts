import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CenterListComponent } from './center-list.component';

describe('CenterListComponent', () => {
  let component: CenterListComponent;
  let fixture: ComponentFixture<CenterListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CenterListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CenterListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
