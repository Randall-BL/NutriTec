import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';  // Importar map para transformar la respuesta

@Injectable({
  providedIn: 'root'  // Hace que el servicio esté disponible globalmente
})
export class PacienteService {
  private apiUrl = 'http://localhost:5210/api/Pacientes';  // Asegúrate de que esta URL sea la correcta

  constructor(private http: HttpClient) { }

  // Método para registrar un nuevo paciente
  registrarPaciente(pacienteData: {
    nombre: string,
    apellidos: string,
    edad: number | null,
    fechaNacimiento: string,
    peso: number | null,
    imc: number | null,
    pais: string,
    pesoActual: number | null,
    cintura: number | null,
    cuello: number | null,
    caderas: number | null,
    musculoPorcentaje: number | null,
    grasaPorcentaje: number | null,
    consumoCaloriasDiarias: number | null,
    email: string,  // Campo email para el registro
    password: string  // Campo password para el registro
  }): Observable<any> {
    console.log('Registrando paciente con datos:', pacienteData); // Log para verificar los datos del paciente
    return this.http.post(this.apiUrl, pacienteData);
  }

  // Método para obtener la lista de pacientes
  obtenerPacientes(): Observable<any[]> {
    console.log('Obteniendo la lista de pacientes'); // Log para verificar la acción
    return this.http.get<any[]>(this.apiUrl);
  }

  // Método para obtener un paciente por ID
  obtenerPacientePorId(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    console.log('Obteniendo paciente por ID:', id); // Log para verificar el ID
    return this.http.get<any>(url);
  }

  // Método para buscar un paciente por email
  obtenerPacientePorEmail(email: string): Observable<any[]> {
    const url = `${this.apiUrl}?email=${email}`;  // Filtramos por email
    console.log('URL para obtener paciente por email:', url); // Log para verificar la URL
    return this.http.get<any[]>(url);
  }

  // Método para buscar un paciente por email y devolver su ID
  obtenerPacienteIdPorEmail(email: string): Observable<number | null> {
    const url = `${this.apiUrl}?email=${email}`;  // Filtramos por email
    console.log('URL para obtener paciente por email para ID:', url); // Log para verificar la URL
    return this.http.get<any[]>(url).pipe(
      map(response => response.length > 0 ? response[0].id : null)  // Retorna el ID del paciente o null
    );
  }

  // Método para actualizar los datos de un paciente
  actualizarPaciente(id: number, pacienteData: any): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    console.log('Actualizando paciente ID:', id, 'con datos:', pacienteData); // Log para verificar la actualización
    return this.http.put(url, pacienteData);
  }

  // Método para eliminar un paciente
  eliminarPaciente(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    console.log('Eliminando paciente ID:', id); // Log para verificar la eliminación
    return this.http.delete(url);
  }

  // Método para verificar si el correo ya está registrado
  verificarEmail(email: string): Observable<any[]> {
    const url = `${this.apiUrl}/verificarEmail?email=${email}`;  // Filtramos por email correctamente
    console.log('URL para verificar email:', url);
    return this.http.get<any[]>(url);
  }
}
