import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanesCComponent } from './planes-c.component';

describe('PlanesCComponent', () => {
  let component: PlanesCComponent;
  let fixture: ComponentFixture<PlanesCComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanesCComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlanesCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
