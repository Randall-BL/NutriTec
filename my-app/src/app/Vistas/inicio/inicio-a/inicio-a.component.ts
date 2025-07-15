import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { AdministradorService } from '../../../servicios/administrador.service';  // Importamos el servicio
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-inicio-a',
  standalone: true,
  imports: [ FormsModule, HttpClientModule ],
  templateUrl: './inicio-a.component.html',
  styleUrl: './inicio-a.component.css',
  providers: [AdministradorService]
})
export class InicioAComponent {
  tipoUsuario: string = '';
  email: string = '';
  password: string = '';

  passwordVisible: boolean = false;

  constructor(private route: ActivatedRoute, private router: Router, private administradorService: AdministradorService) {}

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
      // Llamar al servicio para obtener los administradores
      this.administradorService.obtenerAdministradorPorEmail(this.email).subscribe(
        (response) => {
          // Mostrar todos los datos recibidos en consola
          console.log('Datos recibidos del servidor:', response);
  
          // Filtrar el administrador que tiene el email especificado
          const admin = response.find((a: any) => a.email === this.email);
  
          if (admin) {
            // Comparar la contraseña ingresada con la almacenada
            if (admin.password === this.password) {
              console.log('Inicio de sesión exitoso', admin);
              this.router.navigate(['/sidenavA']);
            } else {
              alert('Contraseña incorrecta. Verifique sus credenciales.');
            }
          } else {
            alert('Administrador no encontrado. Verifique sus credenciales.');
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
