import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class NutricionistaService {
  private apiUrl = 'http://localhost:5210/api/Nutricionistas';
  private apiPacientesUrl = 'http://localhost:5210/api/Pacientes'; // Nueva URL para pacientes

  constructor(private http: HttpClient) { }

  // Método para registrar un nuevo nutricionista
  registrarNutricionista(nutricionistaData: {
    cedula: string,
    nombre: string,
    apellidos: string,
    codigoNutricionista: string,
    edad: number | null,
    fechaNacimiento: string,
    peso: number | null,
    imc: number | null,
    direccion: string,
    foto: string,  // Ahora la foto es una URL
    tarjetaCredito: string,  // Número de tarjeta de crédito como string
    tipoCobro: string,
    email: string,  // Campo email para el registro
    password: string  // Campo password para el registro
  }): Observable<any> {
    return this.http.post(this.apiUrl, nutricionistaData);
  }


  // Método para obtener la lista de nutricionistas
  obtenerNutricionistas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Método para obtener un nutricionista por ID
  obtenerNutricionistaPorId(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<any>(url);
  }

  // Método para obtener un nutricionista por email
  obtenerNutricionistaPorEmail(email: string): Observable<any[]> {
    const url = `${this.apiUrl}?email=${email}`;
    console.log('URL para obtener nutricionista por email:', url);
    return this.http.get<any[]>(url);
  }

  // Método para actualizar los datos de un nutricionista
  actualizarNutricionista(id: number, nutricionistaData: any): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.put(url, nutricionistaData);
  }

  // Método para asociar un paciente a un nutricionista
 // Método para asociar un paciente a un nutricionista
// Método para asociar un paciente a un nutricionista
asociarPaciente(nutricionistaId: number, pacienteEmail: string): Observable<any> {
  // Primero buscar el paciente por email
  return this.http.get<any[]>(`${this.apiPacientesUrl}/byemail?email=${pacienteEmail}`).pipe(
    switchMap(pacientes => {
      if (pacientes.length === 0) {
        throw new Error('Paciente no encontrado'); // Manejo de error si no se encuentra el paciente
      }

      const pacienteId = pacientes[0].id; // Obtener el ID del paciente

      // Ahora realizar la petición PUT con solo el array de IDs
      return this.http.put(`${this.apiUrl}/${nutricionistaId}/asociar-pacientes`, [pacienteId]);
    })
  );
}



  // Método para eliminar un nutricionista
  eliminarNutricionista(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete(url);
  }

  verificarEmail(email: string): Observable<any[]> {
    const url = `${this.apiUrl}/verificarEmail?email=${email}`;  // Filtramos por email correctamente
    console.log('URL para verificar email:', url);
    return this.http.get<any[]>(url);
  }
}
