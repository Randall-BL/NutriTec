import { TestBed } from '@angular/core/testing';
import { ReporteCobroService } from './reporte-cobro.service';

describe('ReporteCobroService', () => {
  let service: ReporteCobroService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReporteCobroService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
