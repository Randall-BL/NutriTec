import { Component } from '@angular/core';
import {FormsModule} from "@angular/forms";
import {Router, RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-bienvenida',
  standalone: true,
  imports: [
    FormsModule,
    RouterOutlet
  ],
  templateUrl: './bienvenida.component.html',
  styleUrl: './bienvenida.component.css'
})
export class BienvenidaComponent {
  tipoUsuarioR: string = '';
  tipoUsuario: string = '';

  constructor(private router: Router) {}

  navigateToinicio() {
    if (this.tipoUsuario === '1') {
      this.router.navigate(['/inicio-N/tipo1']);
    } else if (this.tipoUsuario === '2') {
      this.router.navigate(['/inicio-C/tipo2']);
    } else if (this.tipoUsuario === '3') {
      this.router.navigate(['/inicio-A/tipo3']);
    } else {
      alert('Por favor, selecciona un tipo de usuario para iniciar sesión.');
    }
  }
  navigateToregistro()
  {
    if (this.tipoUsuarioR === '1') {
      this.router.navigate(['/registro-N/tipo1']);
    } else if (this.tipoUsuarioR === '2') {
      this.router.navigate(['/registro-C/tipo2']);
    } else {
      alert('Por favor, selecciona un tipo de usuario para registrarte.');
    }
  }
}
