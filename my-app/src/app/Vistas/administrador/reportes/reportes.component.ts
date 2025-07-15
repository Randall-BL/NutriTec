import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReporteCobroService } from '../../../servicios/reporte-cobro.service';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './reportes.component.html',
  styleUrls: ['./reportes.component.css'],
  providers: [ReporteCobroService]
})
export class ReportesComponent {
  reportes: any[] = [];

  constructor(
    private router: Router,
    private reporteCobroService: ReporteCobroService
  ) {
    this.cargarReportes();
  }

  cargarReportes() {
    this.reporteCobroService.obtenerNutricionistas().subscribe(nutricionistas => {
      this.reportes = nutricionistas.map(nutricionista => {
        const { montoTotal, descuento, montoFinal } = this.reporteCobroService.calcularMonto(nutricionista);
        return {
          email: nutricionista.email,
          nombreCompleto: `${nutricionista.nombre} ${nutricionista.apellidos}`,
          tarjetaCredito: nutricionista.tarjetaCredito,
          cantidadClientes: nutricionista.pacienteIds.length, // Agrega la cantidad de clientes
          montoTotal,
          descuento,
          montoFinal,
          tipoCobro: nutricionista.tipoCobro // Agrega el tipo de cobro
        };
      });
    });
  }

  backToAdmin() {
    this.router.navigate(['/sidenavA']);
  }

  exportarReporte() {
    const pdf = new jsPDF('l', 'mm', 'a4'); // 'l' para orientación horizontal, 'mm' para unidades en milímetros, 'a4' para tamaño de papel A4

    // Agregar título al PDF
    pdf.setFontSize(20);
    pdf.text("Reporte de Cobros Nutri-TEC", 10, 10);
    pdf.setFontSize(12);

    // Definir los datos de la tabla
    const rows = this.reportes.map(reporte => [
      reporte.tipoCobro,
      reporte.email,
      reporte.nombreCompleto,
      reporte.tarjetaCredito,
      reporte.cantidadClientes,
      reporte.montoTotal,
      reporte.descuento,
      reporte.montoFinal
    ]);

    // Agregar la tabla
    autoTable(pdf, {
      head: [['Tipo de Pago', 'Email', 'Nombre Completo', 'Número de Tarjeta', 'Cantidad de Clientes', 'Monto Total', 'Descuento', 'Monto Final']],
      body: rows,
      startY: 20, // Ajusta la posición de inicio de la tabla
      theme: 'grid',
      styles: {
        cellPadding: 5, // Espaciado dentro de las celdas
        fontSize: 10,
        overflow: 'linebreak', // Permitir salto de línea
      },
    });

    pdf.save('reporte.pdf');
  }
}
