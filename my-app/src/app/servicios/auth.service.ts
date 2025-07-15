import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private nutricionistaId: number | null = null;  // Almacena el ID del nutricionista logueado

  // Método para establecer el ID del nutricionista
  setNutricionistaId(id: number) {
    this.nutricionistaId = id;
    console.log('ID del nutricionista guardado en AuthService:', this.nutricionistaId); // Log para verificar
  }

  // Método para obtener el ID del nutricionista logueado
  getNutricionistaId(): number | null {
    console.log('ID del nutricionista recuperado:', this.nutricionistaId); // Log para verificar
    return this.nutricionistaId;
  }

  // Método para limpiar la sesión (cerrar sesión)
  clearSession() {
    this.nutricionistaId = null;
    console.log('Sesión de nutricionista cerrada, ID ahora es:', this.nutricionistaId); // Log para verificar
  }
}
