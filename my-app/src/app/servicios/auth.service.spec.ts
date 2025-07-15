import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should store and retrieve nutricionista ID', () => {
    service.setNutricionistaId(1);
    expect(service.getNutricionistaId()).toBe(1);
    
    service.clearSession();
    expect(service.getNutricionistaId()).toBeNull();
  });

  it('should return null when no ID is set', () => {
    expect(service.getNutricionistaId()).toBeNull();
  });
});

