
/////////////////////////////////////////////////////////////////////



import { Component, EventEmitter, Output, OnInit, Input, OnChanges, SimpleChanges, OnDestroy, inject, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { lastValueFrom, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import Swal from 'sweetalert2';

// --- Importaciones de Angular Material ---
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

// --- Servicios y Componentes ---
import { FichaService } from '../../../services/ficha.service';
import { AuthService } from '../../../services/auth.service';
import { PersonalComponent } from '../seccion3-personal/personal.component';
import { JuvenilesPersonalS3Dto } from '../../../models/JuvenilesPersonalS3Dto';

@Component({
  selector: 'app-seccion-ficha3',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatRadioModule, MatButtonModule,
    MatExpansionModule, MatInputModule, MatCardModule, MatCheckboxModule, MatIconModule, MatDialogModule
  ],
  templateUrl: './seccion-ficha3.component.html',
  styleUrls: ['./seccion-ficha3.component.scss'],
  encapsulation: ViewEncapsulation.None 
})
export class SeccionFicha3Component implements OnInit, OnChanges, OnDestroy {
  // --- Entradas y Salidas del Componente ---
  @Input() datosFicha3: any;
  @Input() activarAutosave!: boolean;
  @Output() onGuardar = new EventEmitter<void>();
  @Output() onEstadoActualizado = new EventEmitter<string>();
  @Output() seccionValidada = new EventEmitter<void>();

  // --- Propiedades Públicas ---
  ficha3Form: FormGroup;
  personalrh: JuvenilesPersonalS3Dto[] = []; 

  // --- Propiedades Privadas ---
  private idFicha: number | null = null;
  private destroy$ = new Subject<void>();
  private readonly fb = inject(FormBuilder);
  private readonly fichaService = inject(FichaService);
  private readonly authService = inject(AuthService);
  private readonly dialog = inject(MatDialog);

  constructor() {
    this.ficha3Form = this.fb.group({
      idFicha: [null],
      idFichas3: [null], // Se añade para consistencia
      usuRegistro: [''], fchRegistro: [null], usuActualiza: [''], fchActualiza: [null],
      estado_s3: [''], usuValida: [''], fchValida: [null], valida_s3: [null],
    });
  }

  // =================================================
  // === CICLOS DE VIDA DE ANGULAR (MODELO FICHA 5) ===
  // =================================================

  ngOnInit(): void {
    this.setupAllFormListeners();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['datosFicha3'] && changes['datosFicha3'].currentValue) {
      this.populateForm(changes['datosFicha3'].currentValue);
      // Se cargan los datos de la tabla solo cuando se confirma que hay un idFicha
      if (this.idFicha) {
        this.cargarPersonal();
      }
    }
    if (changes['activarAutosave']?.currentValue === true && !this.ficha3Form.pristine) {
      this.autosaveSilencioso();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // =================================================
  // === MÉTODOS PÚBLICOS (ACCIONES DE USUARIO) ===
  // =================================================

  public guardarSeccion3(): void {
    this.guardarDatos('C');
  }

  public guardarSeccion3Incompleta(): void {
    this.guardarDatos('I');
  }

  public validarSeccion(): void {
    const estado = this.ficha3Form.get('estado_s3')?.value;
    if (!this.idFicha) {
      Swal.fire('Error', 'No se ha podido identificar la ficha actual.', 'error');
      return;
    }
    if (estado !== 'C') {
      Swal.fire('Validación no permitida', 'La sección 3 debe estar guardada como "Completa" para poder validarla.', 'warning');
      return;
    }
    const payload = { idFichas3: this.ficha3Form.get('idFichas3')?.value, valida_s3: '1' };
    this.fichaService.validarFichaSeccion3(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.ficha3Form.get('valida_s3')?.setValue('1');
        this.seccionValidada.emit();
        Swal.fire({ icon: 'success', title: 'Sección 3 Validada', showConfirmButton: false, timer: 2000 });
      },
      error: (err) => {
        console.error('Error al validar la sección 3:', err);
        Swal.fire('Error', 'No se pudo validar la sección 3.', 'error');
      }
    });
  }

  // =================================================
  // === MÉTODOS PRIVADOS DE CONFIGURACIÓN Y LÓGICA ===
  // =================================================

  private populateForm(data: any): void {
    if (!data) return;
    this.ficha3Form.patchValue(data);
    this.idFicha = this.ficha3Form.get('idFicha')?.value;
  }
  
  private setupAllFormListeners(): void {
    // Este método está listo para añadir la lógica reactiva
    // para los campos que tenga la sección 3.
  }

  private async guardarDatos(estado: 'C' | 'I'): Promise<void> {
    if (estado === 'C' && this.ficha3Form.invalid) {
      this.ficha3Form.markAllAsTouched();
      this.verificarCamposInvalidos();
      Swal.fire('Formulario Inválido', 'Por favor, complete todos los campos requeridos.', 'warning');
      return;
    }

    Swal.fire({
      title: 'Guardando...', text: 'Por favor espere',
      backdrop: `rgba(0,0,0,0.5)`, allowOutsideClick: false,
      showConfirmButton: false,
      willOpen: () => { Swal.showLoading(); }
    });

    const seccionData = this.prepareSaveData(estado);

    try {
      const respuesta = await lastValueFrom(
        this.fichaService.guardarFichaSeccion3(seccionData).pipe(takeUntil(this.destroy$))
      );
      Swal.fire({
        icon: 'success',
        title: respuesta.mensaje || (estado === 'C' ? 'Sección Guardada' : 'Guardado Parcialmente'),
        showConfirmButton: true,
      });
      this.onGuardar.emit();
      this.onEstadoActualizado.emit(seccionData.estado_s3);
      this.ficha3Form.markAsPristine();
    } catch (err) {
      console.error('Error al guardar sección 3:', err);
      Swal.fire('Error', 'No se pudo guardar la Sección 3.', 'error');
    }
  }

  private prepareSaveData(estado: 'C' | 'I'): any {
    const rawValue = this.ficha3Form.getRawValue();
    const seccionData = this.transformarValoresCheckbox(rawValue);
    seccionData.estado_s3 = estado;
    seccionData.idFicha = this.idFicha || seccionData.idFicha;
    return seccionData;
  }

  private autosaveSilencioso(): void {
    if (!this.idFicha || this.ficha3Form.pristine) return;
    const seccionData = this.prepareSaveData('I');
    this.fichaService.guardarFichaSeccion3(seccionData).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.onEstadoActualizado.emit('I');
        this.ficha3Form.markAsPristine();
        console.log('Autosave sección 3 exitoso.');
      },
      error: (err) => console.error('Error en autosave de sección 3:', err)
    });
  }
  
  // --- MÉTODOS DE LÓGICA DE TABLA Y MODALES ---

  cargarPersonal(): void {
    if (!this.idFicha) return;
    this.fichaService.listarPersonalE(this.idFicha).pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => this.personalrh = data,
      error: (err) => console.error('Error al cargar personal de la sección 3', err)
    });
  }

  abrirModalPersonal(): void {
    const dialogRef = this.dialog.open(PersonalComponent, {
      width: '800px',
      data: { idFicha: this.idFicha }
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe(result => {
        if (result) {
            this.cargarPersonal();
        }
    });
  }

  actualizarPersonal(personal: any): void {
    const dialogRef = this.dialog.open(PersonalComponent, {
      width: '800px',
      disableClose: true, 
      data: { ...personal, idFicha: this.idFicha } // Se pasa una copia con el idFicha
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe(fueExitoso => {
      if (fueExitoso) {
        Swal.fire('Actualizado', 'El registro fue actualizado correctamente.', 'success');
        this.cargarPersonal(); 
      }
    });
  }

  eliminarPersonal(personal: any): void {
    Swal.fire({
      title: '¿Eliminar Personal?',
      text: `¿Está seguro de eliminar el registro de ${personal.nombres}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then(result => {
      if (result.isConfirmed && this.idFicha) {
        this.fichaService.eliminarPersonal(personal.id3, this.idFicha).pipe(takeUntil(this.destroy$)).subscribe({
          next: () => {
            Swal.fire('Eliminado', 'El registro fue eliminado correctamente.', 'success');
            this.cargarPersonal();
          },
          error: () => Swal.fire('Error', 'No se pudo eliminar el registro.', 'error')
        });
      }
    });
  }

  // --- MÉTODOS DE UTILIDAD ---

  private transformarValoresCheckbox(formData: any): any {
    const transformedData = { ...formData };
    Object.keys(transformedData).forEach(key => {
      if (typeof transformedData[key] === 'boolean') {
        transformedData[key] = transformedData[key] ? 'S' : '';
      }
    });
    return transformedData;
  }

  private verificarCamposInvalidos(): void {
    console.warn('--- INICIO DE VERIFICACIÓN DE FORMULARIO INVÁLIDO (S3) ---');
    Object.keys(this.ficha3Form.controls).forEach(nombreControl => {
      const control = this.ficha3Form.get(nombreControl);
      if (control && control.invalid) {
        console.log(`❌ Campo Inválido: '%c${nombreControl}'`, 'color: red; font-weight: bold;', {
          valor: control.value,
          estado: control.status,
          errores: control.errors
        });
      }
    });
    console.warn('--- FIN DE VERIFICACIÓN ---');
  }

  public tieneRolEspecialista(): boolean {
    return this.authService.getRoles().includes('ESPECIALISTA');
  }

  getSexoDescripcion(sexo: string): string {
    const map: { [key: string]: string } = { 'M': 'Mujer', 'H': 'Hombre' };
    return map[sexo] || 'No especificado';
  }

  getRegimenDescripcion(regimen: string): string {
    const map: { [key: string]: string } = { '1': '728', '2': '1057 (CAS)', '3': 'DL 276', '4': 'Locación de Servicios', '5': 'No sabe/No precisa' };
    return map[regimen] || 'No especificado';
  }





}
