import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AidPortalComponent } from './aid-portal.component';

describe('AidPortalComponent', () => {
  let component: AidPortalComponent;
  let fixture: ComponentFixture<AidPortalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AidPortalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AidPortalComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
