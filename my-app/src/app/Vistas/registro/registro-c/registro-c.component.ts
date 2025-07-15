import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PacienteService } from '../../../servicios/paciente.service';
import { HttpClientModule } from '@angular/common/http'
import * as CryptoJS from 'crypto-js';  // Importa CryptoJS

@Component({
  selector: 'app-registro-c',
  standalone: true,
  imports: [FormsModule, HttpClientModule],  // Aseguramos la importación del HttpClientModule
  templateUrl: './registro-c.component.html',
  styleUrls: ['./registro-c.component.css'],
  providers: [PacienteService]
})
export class RegistroCComponent {
  email: string = '';
  password: string = '';
  nombre: string = '';
  apellido1: string = '';
  apellido2: string = '';
  edad: number | null = null;
  fechaNacimiento: string = '';
  peso: number | null = null;
  imc: number | null = null;
  pais: string = '';
  cintura: number | null = null;
  cuello: number | null = null;
  caderas: number | null = null;
  musculo: number | null = null;
  grasa: number | null = null;
  consumo: number | null = null;

  passwordVisible: boolean = false;

  constructor(
    private router: Router,
    private pacienteService: PacienteService  // Inyectamos el servicio PacienteService
  ) {
  }

  alternarVisibilidadpassword() {
    this.passwordVisible = !this.passwordVisible;
    const Entradapassword = document.getElementById('password') as HTMLInputElement;
    Entradapassword.type = this.passwordVisible ? 'text' : 'password';
  }

  calcularEdad() {
    const today = new Date();
    const birthDate = new Date(this.fechaNacimiento);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    this.edad = age;
  }

  backTobienvenida() {
    this.router.navigate(['']);
  }

  Enviar() {
    console.log("Formulario enviado");

    const camposFaltantes = [];

    // Validar campos faltantes
    if (!this.nombre) camposFaltantes.push('Nombre');
    if (!this.apellido1) camposFaltantes.push('Apellido 1');
    if (!this.apellido2) camposFaltantes.push('Apellido 2');
    if (!this.fechaNacimiento) camposFaltantes.push('Fecha de Nacimiento');
    if (!this.pais) camposFaltantes.push('País');
    if (!this.peso) camposFaltantes.push('Peso');
    if (!this.imc) camposFaltantes.push('IMC');
    if (!this.cintura) camposFaltantes.push('Cintura');
    if (!this.cuello) camposFaltantes.push('Cuello');
    if (!this.caderas) camposFaltantes.push('Caderas');
    if (!this.musculo) camposFaltantes.push('% Musculo');
    if (!this.grasa) camposFaltantes.push('% Grasa');
    if (!this.consumo) camposFaltantes.push('Consumo diario máximo de calorías');
    if (!this.email) camposFaltantes.push('Correo');
    if (!this.password) camposFaltantes.push('Contraseña');

    // Si hay campos faltantes, muestra una alerta
    if (camposFaltantes.length > 0) {
      alert(`Por favor, complete los siguientes campos: ${camposFaltantes.join(', ')}`);
      return;
    }

    // Verificar si el correo ya está registrado
    this.pacienteService.verificarEmail(this.email).subscribe(
      (response) => {
        if (response.length > 0) {
          // Si el correo ya está en uso, muestra una alerta
          alert('Este correo ya está registrado. Por favor, utiliza otro.');
        } else {
          // Si el correo no está registrado, procedemos a registrar al paciente
          const passwordEncriptada = CryptoJS.MD5(this.password).toString();

          const pacienteData = {
            nombre: this.nombre,
            apellidos: `${this.apellido1} ${this.apellido2}`,
            edad: this.edad,
            fechaNacimiento: this.fechaNacimiento,
            peso: this.peso,
            imc: this.imc,
            pais: this.pais,
            pesoActual: this.peso,
            cintura: this.cintura,
            cuello: this.cuello,
            caderas: this.caderas,
            musculoPorcentaje: this.musculo,
            grasaPorcentaje: this.grasa,
            consumoCaloriasDiarias: this.consumo,
            email: this.email,
            password: passwordEncriptada,
          };

          this.pacienteService.registrarPaciente(pacienteData).subscribe(
            response => {
              console.log('Paciente registrado correctamente', response);
              alert('Registro exitoso');
              this.router.navigate(['']);
            },
            error => {
              console.error('Error al registrar el paciente', error);
              alert('Hubo un error al registrar el paciente');
            }
          );
        }
      },
      error => {
        console.error('Error al verificar el correo electrónico', error);
        alert('Hubo un error al verificar el correo electrónico');
      }
    );
  }
}

