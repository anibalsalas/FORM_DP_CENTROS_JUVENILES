import { Component, HostListener, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FichaService } from '../../services/ficha.service';
import { FichaEntity } from '../../models/ficha.model';
import { Router, RouterModule } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';
import { AuthService } from '../../services/auth.service';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-fichas',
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
  templateUrl: './ficha.component.html',
  styleUrls: ['./ficha.component.scss'],
  encapsulation: ViewEncapsulation.None ,

})
export class FichaComponent implements OnInit {
  displayedColumns: string[] = [
    'idFicha',
    'codUnico',
    'estado',
    'validacion',
    'departamento',
    'provincia',
    'distrito',
    'nomEntidad',
    'nomUnidad',
    'acciones',
  ];
  dataSource = new MatTableDataSource<FichaEntity>();

  fichaForm: FormGroup; // Formulario reactivo para registrar/editar fichas
  ficha: FichaEntity[] = []; // Lista de fichas asignadas
  isEditing: boolean = false; // Bandera para saber si estamos editando

  pageSizeOptions: number[] = [5, 10, 20, 50];
  defaultPageSize: number = 20;
  
  filtroEstado: string = '';
  filtroRegion: string = '';
  regionesUnicas: string[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private fichaService: FichaService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private router: Router,
    private authService: AuthService
  ) {
    // Inicialización del formulario reactivo
    this.fichaForm = this.fb.group({
     // idFicha: [null], // Campo opcional para edición
      idFicha: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      codUnico: ['', [Validators.required, Validators.maxLength(20)]],
      nomEntidad: ['', [Validators.required, Validators.maxLength(500)]],
      nomUnidad: ['', [Validators.required, Validators.maxLength(500)]],
      estado: ['', [Validators.required, Validators.maxLength(1)]],
      departamento: ['', [Validators.required, Validators.maxLength(100)]],
      provincia: ['', [Validators.required, Validators.maxLength(100)]],
      distrito: ['', [Validators.required, Validators.maxLength(100)]],
    });
  }



aplicarFiltros(): void {
  this.dataSource.filterPredicate = (data: FichaEntity, filter: string): boolean => {
    const estadoCoincide = this.filtroEstado ? data.estado === this.filtroEstado : true;
    const regionCoincide = this.filtroRegion ? data.departamento === this.filtroRegion : true;
    return estadoCoincide && regionCoincide;
  };

  this.dataSource.filter = `${this.filtroEstado}-${this.filtroRegion}`;
  if (this.dataSource.paginator) {
    this.dataSource.paginator.firstPage();
  }
}


tieneRolEspecialista(): boolean {
  return this.authService.getRoles().includes('ESPECIALISTA');
}

  ngOnInit(): void {
    this.cargarFichas();
  }


  cargarFichas(): void {
  this.fichaService.listarFichas().subscribe({
    next: (fichas) => {
      this.dataSource.data = fichas;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;

      // Extraer regiones únicas para el select
      this.regionesUnicas = [
        ...new Set(
          fichas
            .map(f => f.departamento)
            .filter((region): region is string => region !== null && region !== undefined)
        )
      ].sort();
    },
    error: () => {
      this.snackBar.open('Error al cargar las fichas', 'Cerrar', {
        duration: 3000,
        horizontalPosition: 'right',
        verticalPosition: 'top',
        panelClass: ['snackbar-error'],
      });
    },
  });
}


  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = filterValue;

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }


  selectedRowIndex: number | null = null;

  onRowClicked(row: any) {
    this.selectedRowIndex = row.idFicha;
  }



  registrarFicha(): void {
    if (this.fichaForm.valid) {
      this.fichaService.registrarFicha(this.fichaForm.value).subscribe({
        next: () => {
          this.cargarFichas();
          this.fichaForm.reset();
          this.snackBar.open('Ficha registrada correctamente', 'Cerrar', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['snackbar-success'],
          });
        },
        error: () => {
          this.snackBar.open('Error al registrar la ficha', 'Cerrar', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['snackbar-error'],
          });
        },
      });
    }
  }

editarFicha(ficha: FichaEntity): void {
  localStorage.removeItem('idFichaPantbc');
  localStorage.removeItem('fichaPantbc');

  localStorage.setItem('idFichaPantbc', ficha.idFicha.toString());
  localStorage.setItem('fichaPantbc', JSON.stringify(ficha));

  for (let i = 1; i <= 7; i++) {
    localStorage.removeItem(`pantbc_s${i}`);
  }
  localStorage.removeItem('pantbc_completadas');

  this.router.navigate(['/dashboard/registrar-ficha']);
}



  limpiarFichaPantbc(): void {
    localStorage.removeItem('fichaPantbc');
    localStorage.removeItem('idFichaPantbc');
    localStorage.removeItem('pantbc_secciones');
    localStorage.removeItem('pantbc_s1'); 
  }



  getEstadoFichaVisual(estado: 'C' | 'I' | null): { texto: string, clase: string } {
  switch (estado) {
    case 'C':
      return { texto: 'Ficha completa', clase: 'badge bg-success' };
    case 'I':
      return { texto: 'Ficha incompleta', clase: 'badge bg-warning text-dark' };
    default:
      return { texto: 'Sin estado', clase: 'badge bg-secondary' };
  }
}



getFlagValidarVisual(flag: any) {
  const flagStr = flag?.toString();  
  switch (flagStr) {
    case '1':
      return { clase: 'bg-success text-white', texto: 'Validada' };
    default:
      return { clase: 'bg-secondary text-white', texto: 'No validada' };
  }
}


  eliminarFicha(idFicha: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar esta ficha?')) {
      this.fichaService.eliminarFicha(idFicha).subscribe({
        next: () => {
          this.cargarFichas();
          this.snackBar.open('Ficha eliminada correctamente', 'Cerrar', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['snackbar-success'],
          });
        },
        error: () => {
          this.snackBar.open('Error al eliminar la ficha', 'Cerrar', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['snackbar-error'],
          });
        },
      });
    }
  }
}




