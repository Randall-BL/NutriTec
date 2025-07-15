import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { NutricionistaService } from '../../../servicios/nutricionista.service';  // Importar el servicio
import { PacienteService } from '../../../servicios/paciente.service';  // Importar el servicio de pacientes
import { AuthService } from '../../../servicios/auth.service';  // Importar el servicio de autenticación
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-asociar-cliente',
  standalone: true,
  imports: [
    FormsModule,
    HttpClientModule
  ],
  templateUrl: './asociar-cliente.component.html',
  styleUrls: ['./asociar-cliente.component.css'],
  providers: [NutricionistaService, PacienteService]
})
export class AsociarClienteComponent {
  email: string = '';  // Campo para ingresar el email del paciente
  nutricionistaId: number | null;  // Este valor se obtiene del servicio de autenticación

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private nutricionistaService: NutricionistaService,
    private pacienteService: PacienteService,
    private authService: AuthService
  ) {
    // Obtener el ID del nutricionista que ha iniciado sesión
    this.nutricionistaId = this.authService.getNutricionistaId();
    console.log('ID del nutricionista en AsociarClienteComponent:', this.nutricionistaId); // Verificar el ID
  }

  backToNutricionista() {
    this.router.navigate(['/sidenavN']);
  }

  Enviar() {
    const camposFaltantes = [];
    if (!this.email) camposFaltantes.push('Correo');

    if (camposFaltantes.length > 0) {
      alert(`Por favor, complete los siguientes campos: ${camposFaltantes.join(', ')}`);
    } else {
      console.log('Buscando paciente con email:', this.email);

      // Llamar al servicio para obtener el paciente por email
      this.pacienteService.obtenerPacientePorEmail(this.email).subscribe(
        (response) => {
          console.log('Datos recibidos del servidor al buscar paciente:', response);

          if (response.length === 0) {
            alert('Paciente no encontrado. Verifique el correo.');
          } else {
            const paciente = response[0]; // Obtener el primer paciente encontrado
            console.log('Paciente encontrado:', paciente);

            if (paciente && paciente.id && this.nutricionistaId !== null) {
              console.log('Asociando paciente ID:', paciente.id, 'con nutricionista ID:', this.nutricionistaId);

              // Asociar el paciente al nutricionista
              this.nutricionistaService.asociarPaciente(this.nutricionistaId, this.email).subscribe(
                response => {
                  console.log('Paciente asociado correctamente:', response);
                  alert('Paciente asociado correctamente.');
                  this.router.navigate(['/sidenavN']);
                },
                (error: any) => {
                  if (error.status === 400 && error.error) {
                    // Manejar el mensaje de error de pacientes ya asociados
                    alert(`Error: ${error.error}`);
                  } else {
                    console.error('Error al asociar paciente:', error);
                    alert('Error al asociar paciente. Intente de nuevo.');
                  }
                }
              );

            } else {
              alert('Nutricionista no encontrado. Asegúrese de haber iniciado sesión.');
            }
          }
        },
        error => {
          console.error('Error al buscar paciente', error);
          alert('Error al buscar paciente. Verifique el correo.');
        }
      );
    }
  }
}
