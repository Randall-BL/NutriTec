import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdministradorService {
  private apiUrl = 'http://localhost:5210/api/administradores';  // URL de la API

  constructor(private http: HttpClient) { }

  // Método para obtener los datos del administrador por email
  obtenerAdministradorPorEmail(email: string): Observable<any> {
    const url = `${this.apiUrl}?email=${email}`;  // Filtramos por email en la API
    return this.http.get<any[]>(url);
  }
}
