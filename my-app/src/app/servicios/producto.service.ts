import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = 'http://localhost:5210/api/Productos'; // Asegúrate de que esta URL sea la correcta

  constructor(private http: HttpClient) { }

  // Método para registrar un nuevo producto
  registrarProducto(productoData: {
    codigoBarras: string,
    descripcion: string,
    tamanoPorcion: string,
    energiaKcal: number | null,
    grasaG: number | null,
    sodioMg: number | null,
    carbohidratosG: number | null,
    proteinaG: number | null,
    vitaminas: string,
    calcioMg: number | null,
    hierroMg: number | null,
    aprobado: boolean
  }): Observable<any> {
    return this.http.post(this.apiUrl, productoData);
  }

  // Método para obtener todos los productos
  obtenerProductos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Método para obtener un producto por ID
  obtenerProductoPorId(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<any>(url);
  }

  // Método para actualizar un producto
  actualizarProducto(id: number, productoData: any): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.put(url, productoData);
  }

  // Método para eliminar un producto
  eliminarProducto(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete(url);
  }
}
