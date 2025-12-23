import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { FichaService } from '../../services/ficha.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-seccion1-listado',
  templateUrl: './seccion1-listado.component.html',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatSnackBarModule,
    RouterModule,
    MatExpansionModule,
    MatSelectModule,
  ],
  styleUrls: ['./seccion1-listado.component.scss']
})
export class Seccion1ListadoComponent implements OnInit {

  displayedColumns = [
  'idFichas1', 'idFicha',
  'p1_1', 'p1_1_1', 'p1_1_1_detalle',
  'p1111FechaConvenio', 'p1111Peridiocidad', 'p1111FechaCaducidad',
  'p1_2', 'p1_2_2',
  // Radios principales
  ...['A','B','C','D','E','F','G','H','I'].map(l => `p1112${l}`),
  // Submotivos solo hasta H
  ...['A','B','C','D','E','F','G','H'].flatMap(l => [
    `p1112${l}A`, `p1112${l}B`, `p1112${l}C`, `p1112${l}D`, `p1112${l}E`,
    `p1112${l}Detalle`
  ]),
  // Campos especiales de la I
  'p1_1_1_2_i_detalle',
  'p1112IO',
  'p1_1_1_2_i_otro_detalle'
];

  dataSource = new MatTableDataSource<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;


    pageSizeOptions: number[] = [5, 10, 20, 50];
  defaultPageSize: number = 20;

  constructor(
    private reporteService: FichaService,
    private snackBar: MatSnackBar,
    private fichaService: FichaService
  ) {}


  mapLabel(campo: string): string {
  const etiquetas: { [key: string]: string } = {
    p1112A: '1.1.1.2.a. ¿Dificultad con lineamientos del MIDIS?',
    p1112B: '1.1.1.2.b. ¿Dificultad para informar saldos?',
    p1112C: '1.1.1.2.c. ¿Dificultad para provisión de alimentos?',
    p1112D: '1.1.1.2.d. ¿Dificultad para comunicar usuarios?',
    p1112E: '1.1.1.2.e. ¿Dificultad para instalar Comité?',
    p1112F: '1.1.1.2.f. ¿Dificultad con acuerdos del Comité?',
    p1112G: '1.1.1.2.g. ¿Dificultad para informar al Comité?',
    p1112H: '1.1.1.2.h. ¿Dificultad para remitir info al MIDIS?',
    p1112I: '1.1.1.2.i. Otro, precisar',
    // Puedes agregar más si deseas personalizar más etiquetas


      // Motivos A
    p1112AA: 'a. Demora en la transferencia de recursos',
    p1112AB: 'b. Falta de personal municipal',
    p1112AC: 'c. Falta de capacitación al personal',
    p1112AD: 'd. Problemas en el sistema habilitado por el Midis',
    p1112AE: 'e. Otro, precisar',

    // Motivos B
    p1112BA: 'a. Falta de personal municipal',
    p1112BB: 'b. Falta de capacitación al personal',
    p1112BC: 'c. Falta de asistencia permanente del Midis',
    p1112BD: 'd. Problemas en el sistema habilitado por el Midis',
    p1112BE: 'e. Otro, precisar',
    
  };
  return etiquetas[campo] || campo;
}

  ngOnInit(): void {
    this.cargarFichas();
  }

  cargarFichas(): void {
    this.fichaService.obtenerFichasSeccion1().subscribe({
      next: (fichas: any[]) => {
        this.dataSource.data = fichas;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: () => {
        this.snackBar.open('Error al cargar las fichas de sección 1', 'Cerrar', {
          duration: 3000
        });
      }
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = filterValue;
  }

  verReporte(ficha: any): void {

    console.log('Ver reporte de:', ficha.idFicha);
  }
}
