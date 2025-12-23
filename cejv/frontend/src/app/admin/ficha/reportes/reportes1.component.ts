// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatSelectModule } from '@angular/material/select';
// import { FormsModule } from '@angular/forms';
// import { ReporteService, ReporteDTO } from '../../../services/reporte.service';

// import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

// @Component({
//   selector: 'app-reporte1',
//   standalone: true,
//   imports: [
//     CommonModule, MatFormFieldModule, MatSelectModule, FormsModule
//   ],
//   templateUrl: './reportes-ficha1.component.html'
// })
// export class Reporte1Component implements OnInit {

//   reportes: ReporteDTO[] = [];
//   reporteSeleccionado: ReporteDTO | null = null;

//   constructor(
//     private reporteService: ReporteService,
//     private sanitizer: DomSanitizer
//   ) {}

//   ngOnInit(): void {
//     this.reporteService.obtenerReportes().subscribe({
//       next: (data) => this.reportes = data
//     });
//   }

//   generarIframeUrl(token: string): SafeResourceUrl {
//     const url = `https://apps2.defensoria.gob.pe:8448/pentaho/Urbano?token=${token}`;
//     return this.sanitizer.bypassSecurityTrustResourceUrl(url);
//   }
// }




import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable } from 'rxjs';

// Importa los módulos necesarios para un componente Standalone
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Reporte, ReporteService1 } from './reporte.service';
//import saveAs from 'file-saver';
import { SafeUrlPipe } from './safe-url.pipe';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-reporte-estadistico1',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
   MatProgressSpinnerModule , SafeUrlPipe
  ],
  templateUrl: './reportes1.component.html',
  styleUrls: ['./reportes1.component.scss']
})
export class ReporteEstadisticoComponent implements OnInit {

  listaReportes$: Observable<Reporte[]> | undefined;
  reporteForm!: FormGroup;

  descargando = false; 



  private reporteUrlBase = environment.api_pentaho_url;

  constructor(
    private reporteService: ReporteService1,
    private fb: FormBuilder


  ) { }

  ngOnInit(): void {
    console.log('🟢 Componente de Reportes INICIADO.'); // 1. Verifica si el componente se carga
    this.reporteForm = this.fb.group({
      reporteSeleccionado: [null, Validators.required]
    });

      console.log('📞 Llamando al servicio getListaReportes...'); // 2. Verifica si se llama al servicio
    this.listaReportes$ = this.reporteService.getListaReportes1();
  }



  iframeUrl: string | null = null;

generarReporte1(): void {
  if (this.reporteForm.invalid) {
    return;
  }

  const reporteSeleccionado: Reporte = this.reporteForm.value.reporteSeleccionado;
  const token = reporteSeleccionado.tokenReporte;
  const destino = reporteSeleccionado.valueReporte;

  const url = `${this.reporteUrlBase}Urbano?token=${token}&dst=${destino}`;

  console.log("Mostrando reporte en iframe:", url);
  this.iframeUrl = url;
}



  descargarReporteExcel1(): void {
  if (this.reporteForm.invalid) {
    return;
  }
  this.descargando = true;
  const reporte: Reporte = this.reporteForm.value.reporteSeleccionado;

  this.reporteService.descargarReporteExcel1(reporte.valueReporte, reporte.tokenReporte)
    .subscribe({
      next: (blob: Blob) => {
        saveAs(blob, `${reporte.nombreReporte}.xls`);
        this.descargando = false;
      },
      error: err => {
        alert('Error al descargar el reporte');
        this.descargando = false;
      }
    });
}

}

function saveAs(blob: Blob, arg1: string) {
  throw new Error('Function not implemented.');
}
