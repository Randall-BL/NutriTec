import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../../servicios/producto.service';  // Importa el servicio ProductoService
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-gestion-platillos',
  standalone: true,
  imports: [FormsModule, HttpClientModule],  // Aseguramos la importación del HttpClientModule
  templateUrl: './gestion-platillos.component.html',
  styleUrls: ['./gestion-platillos.component.css'],
  providers: [ProductoService]  // Proporciona el servicio
})
export class GestionPlatillosComponent {
  codigoBarras: string = '';
  descripcion: string = '';
  tamanoPorcion: string = '';
  energiaKcal: number | null = null;
  grasaG: number | null = null;
  sodioMg: number | null = null;
  carbohidratosG: number | null = null;
  proteinaG: number | null = null;
  vitaminas: string = '';
  calcioMg: number | null = null;
  hierroMg: number | null = null;
  aprobado: boolean = true;

  constructor(
    private router: Router, 
    private productoService: ProductoService  // Inyecta el servicio ProductoService
  ) {}

  backToNutricionista() {
    this.router.navigate(['/sidenavN']);
  }

  Enviar() {
    const productoData = {
      id: 0,
      codigoBarras: this.codigoBarras,  // Asegúrate de que esta propiedad exista
      descripcion: this.descripcion,
      tamanoPorcion: this.tamanoPorcion?.toString() || '',  // Convertir a string
      energiaKcal: this.energiaKcal || 0,
      grasaG: this.grasaG || 0,
      sodioMg: this.sodioMg || 0,
      carbohidratosG: this.carbohidratosG || 0,
      proteinaG: this.proteinaG || 0,
      vitaminas: this.vitaminas,
      calcioMg: this.calcioMg || 0,
      hierroMg: this.hierroMg || 0,
      aprobado: true  // O según tu lógica de negocio
    };
  
    console.log('Datos del producto a registrar:', productoData);
  
    this.productoService.registrarProducto(productoData).subscribe(
      response => {
        console.log('Producto registrado correctamente', response);
        alert('Registro exitoso');
        this.router.navigate(['/sidenavN']);
      },
      error => {
        console.error('Error al registrar el producto', error);
        alert('Hubo un error al registrar el producto');
      }
    );
  }  
}
