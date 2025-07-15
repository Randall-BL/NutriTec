import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { PacienteService } from '../../../servicios/paciente.service';  // Importar el servicio
import { HttpClientModule } from '@angular/common/http';
import * as CryptoJS from 'crypto-js';  // Importa CryptoJS

@Component({
  selector: 'app-inicio-c',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './inicio-c.component.html',
  styleUrls: ['./inicio-c.component.css'],
  providers: [PacienteService]
})
export class InicioCComponent {
  tipoUsuario: string = '';
  email: string = '';
  password: string = '';

  passwordVisible: boolean = false;

  constructor(private route: ActivatedRoute, private router: Router, private pacienteService: PacienteService) {}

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
      // Encriptar la contraseña ingresada con MD5
      const passwordEncriptada = CryptoJS.MD5(this.password).toString();

      // Llamar al servicio para obtener el paciente por email
      this.pacienteService.obtenerPacientePorEmail(this.email).subscribe(
        (response) => {
          // Mostrar todos los datos recibidos en consola
          console.log('Datos recibidos del servidor:', response);

          // Filtrar el paciente que tiene el email especificado
          const paciente = response.find((a: any) => a.email === this.email);

          if (paciente) {
            // Comparar la contraseña ingresada con la almacenada
            if (paciente.password === passwordEncriptada) {
              console.log('Inicio de sesión exitoso', paciente);
              this.router.navigate(['/sidenavC']);
            } else {
              alert('Contraseña incorrecta. Verifique sus credenciales.');
            }
          } else {
            alert('Paciente no encontrado. Verifique sus credenciales.');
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
