import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from "@angular/forms";
import { NutricionistaService } from '../../../servicios/nutricionista.service';  // Asegúrate de importar el servicio
import { HttpClientModule } from '@angular/common/http';
import * as CryptoJS from 'crypto-js';  // Importa CryptoJS

@Component({
  selector: 'app-registro-n',
  standalone: true,
  imports: [ FormsModule, HttpClientModule ],  // Aseguramos la importación del HttpClientModule
  templateUrl: './registro-n.component.html',
  styleUrls: ['./registro-n.component.css'],
  providers: [NutricionistaService]  // Registramos el servicio
})
export class RegistroNComponent implements OnInit {
  tipoUsuarioR: string = '';
  email: string = '';
  password: string = '';
  cedula: string = '';  // Cedula como string
  nombre: string = '';
  apellido1: string = '';
  apellido2: string = '';
  codigoNutricionista: string = '';
  edad: number | null = null;
  fechaNacimiento: string = '';
  peso: number | null = null;
  imc: number | null = null;
  direccion: string = '';
  fotoUrl: string = '';  // URL de la foto
  tarjetaCredito: string = '';  // Tarjeta de crédito como string
  tipoCobro: string = '';

  passwordVisible: boolean = false;


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private nutricionistaService: NutricionistaService  // Inyectamos el servicio NutricionistaService
  ) {
  }

  ngOnInit() {
    this.tipoUsuarioR = this.route.snapshot.data['tipoUsuarioR'] || '';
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

  alternarVisibilidadpassword() {
    this.passwordVisible = !this.passwordVisible;
    const Entradapassword = document.getElementById('password') as HTMLInputElement;
    Entradapassword.type = this.passwordVisible ? 'text' : 'password';
  }

  backTobienvenida() {
    this.router.navigate(['']);
  }

  Enviar() {
    console.log("Formulario enviado");

    const camposFaltantes = [];

    // Verifica que todos los campos estén llenos
    if (!this.cedula) camposFaltantes.push('Número de Cédula');
    if (!this.nombre) camposFaltantes.push('Nombre');
    if (!this.apellido1) camposFaltantes.push('Apellido 1');
    if (!this.apellido2) camposFaltantes.push('Apellido 2');
    if (!this.codigoNutricionista) camposFaltantes.push('Código de Nutricionista');
    if (!this.fechaNacimiento) camposFaltantes.push('Fecha de Nacimiento');
    if (!this.peso) camposFaltantes.push('Peso');
    if (!this.imc) camposFaltantes.push('IMC');
    if (!this.direccion) camposFaltantes.push('Dirección');
    if (!this.fotoUrl) camposFaltantes.push('URL de la Foto');
    if (!this.tarjetaCredito) camposFaltantes.push('Número de Tarjeta de Crédito');
    if (!this.tipoCobro) camposFaltantes.push('Tipo de Cobro');
    if (!this.email) camposFaltantes.push('Correo');
    if (!this.password) camposFaltantes.push('Contraseña');

    if (camposFaltantes.length > 0) {
      alert(`Por favor, complete los siguientes campos: ${camposFaltantes.join(', ')}`);
      return;
    }
    // Verificar si el correo ya está registrado
    this.nutricionistaService.verificarEmail(this.email).subscribe(
      (response) => {
        if (response.length > 0) {
          // Si el correo ya está en uso, muestra una alerta
          alert('Este correo ya está registrado. Por favor, utiliza otro.');
        } else {
          // Encriptar la contraseña con MD5
          const passwordEncriptada = CryptoJS.MD5(this.password).toString();

          const nutricionistaData = {
            cedula: this.cedula,
            nombre: this.nombre,
            apellidos: `${this.apellido1} ${this.apellido2}`,
            codigoNutricionista: this.codigoNutricionista,
            edad: this.edad,
            fechaNacimiento: this.fechaNacimiento,
            peso: this.peso,
            imc: this.imc,
            direccion: this.direccion,
            foto: this.fotoUrl,
            tarjetaCredito: this.tarjetaCredito,
            tipoCobro: this.tipoCobro,
            email: this.email,
            password: passwordEncriptada,
            pacienteIds: [] // Asegúrate de que esté inicializado como un array vacío
          };

          // Imprimir el objeto JSON que se enviará
          console.log('Datos enviados:', JSON.stringify(nutricionistaData, null, 2));

          this.nutricionistaService.registrarNutricionista(nutricionistaData).subscribe(
            (response) => {
              console.log('Nutricionista registrado correctamente', response);
              alert('Registro exitoso');
              this.router.navigate(['']);
            },
            (error) => {
              console.error('Error al registrar el nutricionista', error);

              // Verificar y mostrar los detalles del error de validación
              if (error.status === 400) {
                console.error('Error 400: Bad Request. Detalles del error:', error.error);

                // Muestra los errores específicos de validación
                if (error.error.errors) {
                  for (const key in error.error.errors) {
                    if (error.error.errors.hasOwnProperty(key)) {
                      console.error(`Campo: ${key}, Error: ${error.error.errors[key].join(', ')}`);
                    }
                  }
                }
              }

              alert('Hubo un error al registrar el nutricionista. Verifica los campos.');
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
