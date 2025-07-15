import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionPlatillosComponent } from './gestion-platillos.component';

describe('GestionPlatillosComponent', () => {
  let component: GestionPlatillosComponent;
  let fixture: ComponentFixture<GestionPlatillosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionPlatillosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionPlatillosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
