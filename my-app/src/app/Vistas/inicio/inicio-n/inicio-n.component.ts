import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { NutricionistaService } from '../../../servicios/nutricionista.service';  // Importar el servicio
import { HttpClientModule } from '@angular/common/http';
import { AuthService } from '../../../servicios/auth.service';  // Importar el servicio de autenticación
import * as CryptoJS from 'crypto-js';  // Importa CryptoJS

@Component({
  selector: 'app-inicio-n',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './inicio-n.component.html',
  styleUrls: ['./inicio-n.component.css'],
  providers: [NutricionistaService]
})
export class InicioNComponent {
  tipoUsuario: string = '';
  email: string = '';
  password: string = '';

  passwordVisible: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private nutricionistaService: NutricionistaService,
    private authService: AuthService  // Inyectar el servicio de autenticación
  ) {}

  alternarVisibilidadpassword() {
    this.passwordVisible = !this.passwordVisible;
    const Entradapassword = document.getElementById('password') as HTMLInputElement;
    Entradapassword.type = this.passwordVisible ? 'text' : 'password';
  }

  backTobienvenida() {
    this.router.navigate(['']);
  }

  Enviar() {
    const camposFaltantes = [];

    if (!this.email) {
      camposFaltantes.push('Correo');
    }

    if (!this.password) camposFaltantes.push('Contraseña');

    if (camposFaltantes.length > 0) {
      alert(`Por favor, complete los siguientes campos: ${camposFaltantes.join(', ')}`);
    } else {

      // Encriptar la contraseña con MD5
      const passwordEncriptada = CryptoJS.MD5(this.password).toString();

      // Llamar al servicio para obtener el nutricionista por email
      this.nutricionistaService.obtenerNutricionistaPorEmail(this.email).subscribe(
        (response) => {
          console.log('Datos recibidos del servidor:', response); // Verifica la respuesta

          // Filtrar el nutricionista que tiene el email especificado
          const nutricionista = response.find((a: any) => a.email.toLowerCase() === this.email.toLowerCase());

          if (nutricionista) {
            // Comparar la contraseña ingresada con la almacenada
            if (nutricionista.password === passwordEncriptada) {
              console.log('Inicio de sesión exitoso', nutricionista);
              this.authService.setNutricionistaId(nutricionista.id); // Almacenar el ID del nutricionista
              console.log('ID del nutricionista almacenado:', nutricionista.id); // Verificar el ID
              this.router.navigate(['/sidenavN']);

            } else {
              alert('Contraseña incorrecta. Verifique sus credenciales.');
            }
          } else {
            alert('Nutricionista no encontrado. Verifique sus credenciales.');
          }
        },
        (error) => {
          console.error('Error en el inicio de sesión', error);
          alert('Error al iniciar sesión. Verifique sus credenciales.');
        }
      );
    }
  }
}
