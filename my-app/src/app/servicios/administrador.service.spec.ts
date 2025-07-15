import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AdministradorService } from './administrador.service';

describe('AdministradorService', () => {
  let service: AdministradorService;
  let httpMock: HttpTestingController;

  const apiUrl = 'http://localhost:5210/api/Administradores';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],  // Módulo para pruebas de HttpClient
      providers: [AdministradorService]
    });
    service = TestBed.inject(AdministradorService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();  // Verifica que no haya solicitudes pendientes
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve an administrator by email via GET', () => {
    const mockResponse = [
      {
        id: 1,
        email: "admin@example.com",
        password: "hashed_password",
        nombre: "Carlos",
        apellidos: "Mendoza",
        createdAt: "2024-09-15T12:00:00"
      }
    ];

    service.obtenerAdministradorPorEmail('admin@example.com').subscribe((admin) => {
      expect(admin.length).toBe(1);
      expect(admin[0].email).toBe('admin@example.com');
      expect(admin[0].nombre).toBe('Carlos');
    });

    const req = httpMock.expectOne(`${apiUrl}?email=admin@example.com`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });
});
