import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsociarClienteComponent } from './asociar-cliente.component';

describe('AsociarClienteComponent', () => {
  let component: AsociarClienteComponent;
  let fixture: ComponentFixture<AsociarClienteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsociarClienteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsociarClienteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
