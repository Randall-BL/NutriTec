import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReporteCobroService {
  private apiUrl = 'http://localhost:5210/api/Nutricionistas';

  constructor(private http: HttpClient) { }

  // Método para obtener todos los nutricionistas
  obtenerNutricionistas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Método para calcular el monto a cobrar basado en el tipo de cobro
  calcularMonto(nutricionista: any): { montoTotal: number, descuento: number, montoFinal: number } {
    const numeroPacientes = nutricionista.pacienteIds.length;
    let montoTotal = numeroPacientes * 1; // 1 dólar por paciente
    let descuento = 0;

    if (nutricionista.tipoCobro === 'mensual') {
      descuento = montoTotal * 0.05; // 5% descuento
    } else if (nutricionista.tipoCobro === 'anual') {
      descuento = montoTotal * 0.10; // 10% descuento
    }

    const montoFinal = montoTotal - descuento;
    return { montoTotal, descuento, montoFinal };
  }
}
